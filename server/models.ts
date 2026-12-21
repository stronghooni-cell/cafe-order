// server/models.ts — 표를 모델로 : 메뉴 사진 주소를 더함 (DAY56)
// db/cafe.sql(DAY43) · auth.sql(DAY55) · image.sql(DAY56)의 표와 열
import { DataTypes } from 'sequelize';
import type {
  Model, InferAttributes, InferCreationAttributes, NonAttribute,
} from 'sequelize';
import { sequelize } from './db.ts';

// 메뉴 하나 — menus 표의 한 행과 같은 모양
export interface MenuModel extends Model<
  InferAttributes<MenuModel>,          // 읽을 때의 모양 — 아래 칸 모두
  InferCreationAttributes<MenuModel>   // create에 주는 모양
> {
  id: number;
  name: string;
  price: number;
  category: string;              // 커피 · 음료 · 디저트
  description: string | null;    // 비워도 되는 열
  image_url: string | null;      // 메뉴 사진 주소 — 사진을 올리기 전에는 NULL (DAY56)
}

// 주문 하나 — orders 표의 한 행과 같은 모양
export interface OrderModel extends Model<
  InferAttributes<OrderModel>,
  InferCreationAttributes<OrderModel>
> {
  id: number;
  total: number;
  created_at: Date;              // DATETIME 열
  user_id: number | null;        // 외래키 — users의 id, 주문한 사람이 없으면 NULL (DAY55)
  OrderItems?: NonAttribute<OrderItemModel[]>;   // include로 함께 읽은 담긴 메뉴
}

// 주문에 담긴 메뉴 한 줄 — order_items 표의 한 행과 같은 모양
export interface OrderItemModel extends Model<
  InferAttributes<OrderItemModel>,
  InferCreationAttributes<OrderItemModel>
> {
  id: number;
  order_id: number;              // 외래키 — orders의 id
  menu_id: number;               // 외래키 — menus의 id
  Menu?: NonAttribute<MenuModel>;   // include로 함께 읽은 메뉴
}

// 사용자 한 명 — users 표(auth.sql)의 한 행과 같은 모양 (DAY55)
export interface UserModel extends Model<
  InferAttributes<UserModel>,
  InferCreationAttributes<UserModel>
> {
  id: number;
  email: string;
  name: string;
  password_hash: string;         // bcrypt 해시 — NOT NULL이라 null이 없음
}

// 메뉴 — menus 표
export const Menu = sequelize.define<MenuModel>('Menu', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  price: { type: DataTypes.INTEGER, allowNull: false },
  category: { type: DataTypes.STRING(10), allowNull: false },
  description: DataTypes.STRING(100),
  image_url: DataTypes.STRING(200), // 메뉴 사진 주소 (DAY56)
}, { tableName: 'menus', timestamps: false });

// 주문 — orders 표(번호는 cafe.sql처럼 직접 정하는 id)
export const Order = sequelize.define<OrderModel>('Order', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  total: { type: DataTypes.INTEGER, allowNull: false },
  created_at: { type: DataTypes.DATE, allowNull: false },
  user_id: DataTypes.INTEGER,    // 주문한 사람 — 비워도 되는 열 (DAY55)
}, { tableName: 'orders', timestamps: false });

// 주문에 담긴 메뉴 — order_items 표(id와 외래키 둘)
export const OrderItem = sequelize.define<OrderItemModel>('OrderItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  order_id: { type: DataTypes.INTEGER, allowNull: false },
  menu_id: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'order_items', timestamps: false });

// 주문 하나에 담긴 메뉴 여럿 — order_items.order_id → orders.id
Order.hasMany(OrderItem, { foreignKey: 'order_id' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });
// 담긴 메뉴가 어느 메뉴인지 — order_items.menu_id → menus.id
OrderItem.belongsTo(Menu, { foreignKey: 'menu_id' });

// 사용자 — users 표(auth.sql) : 비밀번호 대신 해시
export const User = sequelize.define<UserModel>('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  name: { type: DataTypes.STRING(20), allowNull: false },
  password_hash: { type: DataTypes.STRING(60), allowNull: false },
}, { tableName: 'users', timestamps: false });

// 한 사람이 주문 여럿 — orders.user_id → users.id (auth.sql)
User.hasMany(Order, { foreignKey: 'user_id' });
Order.belongsTo(User, { foreignKey: 'user_id' });

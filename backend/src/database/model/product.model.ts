import {
    DataTypes,
    CreationOptional,
    InferAttributes,
    InferCreationAttributes,
    Model,
    ForeignKey,
  } from "sequelize";
  import sequelize from "../config";
  import { Store } from "./store.model";
  import { ProductStatus } from "../../enums";
  
  export class Product extends Model<
    InferAttributes<Product>,
    InferCreationAttributes<Product>
  > {
    declare id: CreationOptional<string>;
    declare storeId: ForeignKey<Store["id"]>;
    declare isActive: boolean;
    declare status: CreationOptional<typeof ProductStatus[keyof typeof ProductStatus]>;
    declare name: string;
    declare category: string;
    declare price: number;
    declare quantity: number;
  
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
    declare deletedAt: CreationOptional<Date>;
  }
  
  Product.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      storeId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: "store_id",
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      status: {
        type: DataTypes.ENUM(
          ProductStatus.OUT_OF_STOCK,
          ProductStatus.DISCONTINUED,
          ProductStatus.RESTOCKING,
          ProductStatus.PREORDER,
          ProductStatus.BACKORDER,
          ProductStatus.SPECIAL,
          ProductStatus.LIMITED_TIME,
          ProductStatus.NEW,
          ProductStatus.FEATURED
        ),
        allowNull: false,
        defaultValue: ProductStatus.NEW,
      },
      name: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },
      category: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          min: 0,
        },
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 0,
        },
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      deletedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: "products",
      timestamps: true,
      underscored: true,
      indexes: [
        { fields: ["id"] },
        { fields: ["category"] },
        { fields: ["store_id"] },
      ],
    }
  );
  
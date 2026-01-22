import {
    DataTypes,
    CreationOptional,
    InferAttributes,
    InferCreationAttributes,
    Model,
  } from "sequelize";
  import sequelize from "../config";
  import { StoreStatus } from "../../enums";
  
  export class Store extends Model<
    InferAttributes<Store>,
    InferCreationAttributes<Store>
  > {
    declare id: CreationOptional<string>;
    declare name: string;
    declare location: string;
    declare isActive: CreationOptional<boolean>;
    declare status: CreationOptional<typeof StoreStatus[keyof typeof StoreStatus]>;
    declare deletedAt: CreationOptional<Date>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
  }
  
  Store.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      status: {
        type: DataTypes.ENUM(
          StoreStatus.OPEN,
          StoreStatus.CLOSED,
          StoreStatus.MAINTENANCE,
          StoreStatus.TEMPORARILY_CLOSED,
          StoreStatus.CLOSED_PERMANENTLY,
          StoreStatus.CLOSED_TEMPORARILY
        ),
        allowNull: false,
        defaultValue: StoreStatus.OPEN,
      },
      location: {
        type: DataTypes.STRING(255),
        allowNull: false,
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
      tableName: "stores",
      timestamps: true,
      underscored: true,
    }
  );
  
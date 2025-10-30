export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("reviews", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    placeid: {
      type: Sequelize.INTEGER,
      references: { model: "places", key: "id" },
      onDelete: "CASCADE",
    },
    criteriaid: {
      type: Sequelize.INTEGER,
      references: { model: "criteria", key: "id" },
      onDelete: "CASCADE",
    },
    phrases: { type: Sequelize.JSON, allowNull: true },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable("reviews");
}

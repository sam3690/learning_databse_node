export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("packages", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    userid: {
      type: Sequelize.INTEGER,
      references: { model: "users", key: "id" },
      onDelete: "CASCADE",
    },
    name: { type: Sequelize.STRING, allowNull: false },
    createdAt: { type: Sequelize.DATE, defaultValue: Sequelize.NOW },
    updatedAt: { type: Sequelize.DATE, defaultValue: Sequelize.NOW },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable("packages");
}

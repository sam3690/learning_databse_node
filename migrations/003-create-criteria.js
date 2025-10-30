export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("criteria", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: Sequelize.STRING, allowNull: false },
    keywords: { type: Sequelize.JSON, allowNull: true },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable("criteria");
}

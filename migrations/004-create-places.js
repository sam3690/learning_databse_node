export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("places", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    source: { type: Sequelize.STRING, allowNull: false },
    name: { type: Sequelize.STRING, allowNull: false },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable("places");
}

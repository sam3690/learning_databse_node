export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("sources_nested_group", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    groupid: {
      type: Sequelize.INTEGER,
      references: { model: "userplacesgroup", key: "id" },
      onDelete: "CASCADE",
    },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable("sources_nested_group");
}

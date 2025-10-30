export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("userplacesgroup", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    userid: {
      type: Sequelize.INTEGER,
      references: { model: "users", key: "id" },
      onDelete: "CASCADE",
    },
    placeid: {
      type: Sequelize.INTEGER,
      references: { model: "places", key: "id" },
      onDelete: "CASCADE",
    },
    is_main: { type: Sequelize.BOOLEAN, defaultValue: false },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable("userplacesgroup");
}

/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "error",
  run: async (client, name, error) => {
    client.log(`Lavalink "${name}" error ${error}`, "error");
  },
};

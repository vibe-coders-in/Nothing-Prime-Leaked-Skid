/** @format
 *
 * By Surya
 * Version: v2
 * © Trixo
 */

module.exports = {
  name: "error",
  run: async (client, name, code, reason) => {
    client.log(
      `Lavalink ${name}: Closed, Code ${code}, Reason ${reason || "No reason"}`,
      "error",
    );
  },
};

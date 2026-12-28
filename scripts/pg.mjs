import EmbeddedPostgres from "embedded-postgres";

const pg = new EmbeddedPostgres({
  databaseDir: "/tmp/pgdata",
  user: "postgres",
  password: "postgres",
  port: 55432,
  persistent: true,
});

const cmd = process.argv[2] ?? "start";

if (cmd === "start") {
  await pg.initialise();
  await pg.start();
  try { await pg.createDatabase("roqa"); } catch (e) { console.log("db exists:", e.message); }
  console.log("postgres ready on 55432");
} else if (cmd === "stop") {
  await pg.stop();
  console.log("stopped");
}

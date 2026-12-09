//importing prisma client from prisma package
import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client.js";

//instance of prisma client
const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

//function which will allow us to run the queries to the database
async function main() {
  //CRUD Operations:
}

main()
  .then(async () => await prisma.$disconnect())
  .catch(async (e) => {
    console.log("Error: ", e);
    await prisma.$disconnect();
    process.exit(1);
  });
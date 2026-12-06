import fs from "fs";


if(process.argv.length < 3) {
  console.error("Usage: node rename_direction.js <file>");
  process.exit(1);
}

const filePath = process.argv[2];
const content = JSON.parse(fs.readFileSync(filePath, "utf-8"));
for (const item of content) {
  if (item.role === "direction") {
    item.role = "hint";
  }
}
console.log(JSON.stringify(content, null, 2));

const c=require("crypto"),fs=require("fs");const v=process.env.DATABASE_URL||"";const p=process.env.POSTGRES_URL||"";
console.log("BB-NMI4286166 VERCEL_ENV="+process.env.VERCEL_ENV+" DATABASE_URL_len="+v.length+" sha256_12="+c.createHash("sha256").update(v).digest("hex").slice(0,12)+" POSTGRES_URL_len="+p.length);
fs.mkdirSync("public",{recursive:true});fs.writeFileSync("public/index.html","ok");

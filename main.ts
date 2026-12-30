import{readFileSync}from'fs';let b=readFileSync(process.argv[2]||0);for(let i=0;i<b.length;i++)if((b[i]|32)>96&&(b[i]|32)<123)b[i]^=32;process.stdout.write(b);

const express = require("express"); //expess 쓰겟다
const app = express();

app.use(express.static(__dirname + "/public")); // css 서버에 등록

//몽고디비 연결
const { MongoClient } = require("mongodb");
let db;
const url =
  "mongodb+srv://lee72729799:o38NTE8oVNkS28xN@taegukflower.nwfsren.mongodb.net/?retryWrites=true&w=majority&appName=taegukflower";
new MongoClient(url)
  .connect()
  .then((client) => {
    console.log("DB연결성공");
    db = client.db("forum2");
  })
  .catch((err) => {
    console.log(err);
  });

//서버 띄우기
app.listen(8080, () => {
  console.log("http://localhost:8080에서 서버 실행중");
});

//간단한 서버 기능
app.get("/", (요청, 응답) => {
  응답.sendFile(__dirname + "/index.html");
});

app.get("/shop", (요청, 응답) => {
  응답.send("쇼핑 페이지임");
});

//html 보여주기
app.get("/about", (요청, 응답) => {
  응답.sendFile(__dirname + "/about.html");
});

//db에 데이터 쓰기
app.get("/news", (요청, 응답) => {
  db.collection("post").insertOne({ title: "어쩌구" });
  응답.send("오늘 뉴스");
});

//db에 데이터 출력
//전부출력
app.get("/all", async (요청, 응답) => {
  let result = await db.collection("post").find().toArray();
  console.log(result);
  응답.send("DB에 있던 게시물임다");
});

//첫번째글 제목만 출력
app.get("/list", async (요청, 응답) => {
  let result = await db.collection("post").find().toArray();
  console.log(result[0].title); //arrry 0번째 objet.title
  응답.send("DB에 있던 게시물임다");
});

//[{}{}]

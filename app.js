function oyinniBoshlash() {
  const foydalanuvchiSon = parseInt(document.getElementById("foydalanuvchiSon").value);
  const natijaDiv = document.getElementById("natija");
  const tasodifiySon = Math.floor(Math.random() * 10) + 1;

  if (!foydalanuvchiSon || foydalanuvchiSon < 1 || foydalanuvchiSon > 10) {
    natijaDiv.innerHTML = " Iltimos, 1 dan 10 gacha son kiriting!";
    natijaDiv.className = "yutqazdi";
    return;
  }

  if (foydalanuvchiSon === tasodifiySon) {
    natijaDiv.innerHTML = ` Tabriklaymiz! Siz yutdingiz!<br>
    Siz tanlagan son: <b>${foydalanuvchiSon}</b><br>
    Kompyuter tanlagan son: <b>${tasodifiySon}</b>`;
    natijaDiv.className = "yutdi";
  } else {
    natijaDiv.innerHTML = `Afsus! Yutqazdingiz.<br>
    Siz tanlagan son: <b>${foydalanuvchiSon}</b><br>
    Kompyuter tanlagan son: <b>${tasodifiySon}</b>`;
    natijaDiv.className = "yutqazdi";
  }
}

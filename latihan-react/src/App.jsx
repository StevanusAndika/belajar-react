import { useState, useEffect } from "react";
import Header from "./components/Header";

function App() {
  const [likes, setLikes] = useState(0); //konstanta untuk counter suka
  const [effectMessage, setEffectMessage] = useState(""); //konstanta untuk menampilkan jumlah suka
  const [isLiked,setIsLiked] = useState(false) //konstanta untuk cek kondisi like atau belum

  useEffect(() => {
    setEffectMessage(`Anda sekarang memiliki Jumlah suka sebanyak ${likes} suka`);
  }, [likes]);

  function HandleLike() {
    if(isLiked){ //cek kondisi jika dislike/undo maka likes -1
   setLikes(likes- 1);
    }else{
      setLikes(likes + 1); //jika like maka jumlah bertambah 1
    }
    setIsLiked(!isLiked); //konstanta setisliket tidak sama dengan liked
    
  }
  return (
    <div>
      <Header />
      <h1>Jumlah suka: </h1>
      <p>Jumlah Likes: {likes}</p>
      <p>{effectMessage}</p>
      <button onClick={HandleLike}>Suki</button>
    </div>
  );
}

export default App;
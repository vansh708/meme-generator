import React ,{useEffect,useState} from "react";
import Memecard from "../components/Cards";
import { getAllMemes} from "../components/api/memes.js";
const Homepage = () => {
    const [data,setData] = useState ( [] );
    useEffect(() => {
        getAllMemes().then((memes) => setData(memes.data.memes));
    }, []);



    return (
        <div className="row">
            {
                data.map(el => < Memecard img={el.url} title={el.name} />)
            }
            
        </div>
    );
};

export default Homepage;
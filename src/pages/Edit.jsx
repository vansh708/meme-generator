import React, { useState, createRef } from "react";
import { useSearchParams } from "react-router-dom";
import html2canvas from "html2canvas";
import Text from "../components/Text";

const Editpage = () => {
    const [params] = useSearchParams();
    const [count, setCount] = useState(0);
    const memeRef = createRef();

    const addText = () => {
        setCount(prev => prev + 1);
    };

    const saveMeme = () => {
        html2canvas(memeRef.current, {
            useCORS: true,
            backgroundColor: null,
            scale: 2
        }).then((canvas) => {
            const link = document.createElement("a");
            link.download = "meme.jpeg";
            link.href = canvas.toDataURL("image/jpeg", 1.0);
            link.click();
        });
    };

    return (
        <div>
            <div
                style={{ width: "700px", border: "1px solid", position: "relative" }}
                ref={memeRef}
                className="meme mt-5 mb-5"
            >
                <img src={params.get("url")} width="250px" alt="" />

                {Array(count)
                    .fill(0)
                    .map((_, i) => (
                        <Text key={i} />
                    ))}
            </div>

            <button onClick={addText}>Add Text</button>
            <button onClick={saveMeme}>Save</button>
        </div>
    );
};

export default Editpage;

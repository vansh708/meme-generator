import React,{useRef,useState} from "react";
import Draggable from "react-draggable";

const Text = () =>{
    const [editMode,setEditmode] = useState(false);
    const [val,setVal] =useState('Double click to edit');
    const nodeRef = useRef(null);
   
    return (
        <Draggable nodeRef={nodeRef}>
            <div ref={nodeRef}>
                {
                    editMode ? (
                        <input 
                        onDoubleClick={(e)=>setEditmode(false)} 
                        value={val} 
                        onChange={e => setVal(e.target.value)}
                        /> 
                    ): (
                        <h1 onDoubleClick={e => setEditmode(true)}>{val}</h1>
                    )
                }
            </div>
        </Draggable>
    );
};

export default Text;
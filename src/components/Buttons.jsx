import Button from "./Button";

const Buttons = ({icons,handleOnclick})=>{
    return (
        <div className='flex flex-wrap  justify-center font-bold text-2xl'>
            {icons.map((icon)=>(
                <Button icon = {icon} handleOnclick = {handleOnclick}/>
            ))}
   
        </div>
    );
     
}
export default Buttons;
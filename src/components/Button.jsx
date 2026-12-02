const Button = ({icon,handleOnclick})=>{
    return (
        <button
        className='border w-15 h-15 m-2 bg-gray-300 rounded-lg'
        onClick={handleOnclick}
        value={icon}
        >{icon}</button>
    );
}
export default Button;
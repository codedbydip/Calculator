const Display = ({num}) =>{
    return (
        <input 
          type="text"
          className='border px-5 py-5 mx-auto my-6 rounded-full  bg-white
          outline-none  font-bold'
          value={num}
          readOnly
          
        />
    );
}
export default Display;
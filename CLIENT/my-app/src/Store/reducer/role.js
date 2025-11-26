
const initialState=
{
   role:"" 
}

const reducer=(state=initialState,action)=>
{
    switch (action.type)
    {
        case "update_role":
        return{
            [action.payload.key]: action.payload.value
        }
        default:
            return state
    }
}
export default reducer
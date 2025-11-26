import {combineReducers} from 'redux'
import role from "./role"

const reducers=combineReducers(
    {
       role:role 
    }
)
export default reducers
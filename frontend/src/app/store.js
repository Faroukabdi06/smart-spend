import { configureStore} from "@reduxjs/toolkit"

import authReducer from "../features/Auth/authSlice"
import transactionReducer from "../features/Transactions/transactionSlice"

export  const store = configureStore({
    reducer : {
        auth : authReducer,
        transaction : transactionReducer
    }
})

// export default store
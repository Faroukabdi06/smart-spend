import React from 'react'
import {Formik,Field,Form, ErrorMessage} from "formik"
import * as Yup from "yup"
import {createtransaction} from "../features/Transactions/transactionSlice"
import {useDispatch,useSelector} from "react-redux"
import { useNavigate } from 'react-router-dom'


const formschema = Yup.object().shape({
    title : Yup.string().required("title is required"),
    amount : Yup.number().positive("must be a positive number").typeError("amount must be a number").required("amount is required"),
    transaction_type : Yup.string().required("transaction type is required"),
    category : Yup.string().required("category is required")
})


function TransactionForm() {
    const {loading,error} = useSelector((state)=>state.transaction)
    const dispatch = useDispatch()
    const navigate = useNavigate()
  return (
    <div>
        <Formik
        initialValues={{
            title:'',
            amount:"",
            transaction_type:"",
            category:""
        }}
        validationSchema = {formschema}
        onSubmit={(values,{resetForm})=>{
            dispatch(createtransaction(values))
            resetForm()
            navigate("/transactions")

        }}
        >
            {({isSubmitting})=>(
                <Form>
                    <Field type="text" name="title" placeholder="title"/>
                    <ErrorMessage name="title" component="div" className='error'/>

                    <Field type="number" name="amount" placeholder="amount"/>
                    <ErrorMessage name="amount" component="div" className='error' />

                    <Field as="select" name="transaction_type">
                        <option value="">--select transaction type--</option>
                        <option value="EXPENSE">Expense</option>
                        <option value="INCOME">Income</option>

                    </Field>
                    <ErrorMessage name='transaction_type' component="div" className='error'/>

                    <Field type="text" name="category" placeholder="category"/>
                    <ErrorMessage name="category" component="div" className='error'/>

                    <button
                    type="submit"
                    disabled ={loading || isSubmitting}
                    >
                    {loading ?"submitting" : "submit"}
                    </button>

                    {error && <div className="error">{error}</div>}
                </Form>
            )}

        </Formik>

    </div>
  )
}

export default TransactionForm

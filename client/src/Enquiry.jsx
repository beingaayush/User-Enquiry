import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from "react-toastify";
import EnquiryForm from './EnquiryForm'
import EnquiryList from './EnquiryList'
import axios from 'axios';


function Enquiry() {

    let [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
        _id: ''
    })

    let [enquiryView, setEnquiryView] = useState([])

    let getAllEnquiry = () => {
        axios.get(`http://localhost:8000/api/website/enquiry/view`).then((res) => {
            return res.data
        }).then((finalData) => {
            if (finalData.status) {
                setEnquiryView(finalData.enquiry)
            }
        })
    }
    useEffect(() => {
        getAllEnquiry();
    }, [])


    return (
        <div>
            <ToastContainer />
            <h1 className='text-[40px] text-center py-6 font-bold text-cyan-700'>User Enquiry</h1>

            <div className='grid grid-cols-[30%_auto] gap-10'>
                <EnquiryForm getAlldata={getAllEnquiry} formData={formData} setFormData={setFormData} />
                <EnquiryList data={enquiryView} getAllEnquiry={getAllEnquiry} setFormData={setFormData} />
            </div>
        </div>
    )
}

export default Enquiry
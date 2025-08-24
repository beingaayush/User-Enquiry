import React, { useState } from 'react'
import { Button, Checkbox, Label, TextInput, Textarea } from "flowbite-react";
import axios from 'axios';
import { toast } from 'react-toastify';

function EnquiryForm({ getAlldata, formData, setFormData }) {

    let saveEnquiry = (e) => {
        e.preventDefault()

        if (formData._id) {
            console.log("PUT request to:", `http://localhost:8000/api/website/enquiry/update/${formData._id}`);
            console.log("Payload:", formData);

            console.log("Updating enquiry id:", formData._id, "with data:", formData);

            //update
            axios.put(`http://localhost:8000/api/website/enquiry/update/${formData._id}`, formData).then((res) => {
                toast.success("Enquiry updated Successfully")
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    message: '',
                    _id: null
                })
                getAlldata();

            })
        }
        else {
            axios.post(`http://localhost:8000/api/website/enquiry/insert`, formData).then((res) => {
                console.log(res.data);
                getAlldata();
                toast.success("Enquiry Saved Successfully")
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    message: ''
                })
            })
        }
    }


    let getValue = (e) => {
        let inputName = e.target.name;
        let inputValue = e.target.value;

        let oldData = { ...formData }
        oldData[inputName] = inputValue;
        setFormData(oldData);
    }



    return (
        <div className='bg-gray-200 p-4'>
            <h2 className='text-[20px] font-bold text-center'>Enquiry Form</h2>
            <form action="" onSubmit={saveEnquiry}>
                <div className='py-3'>
                    <Label htmlFor="name">Name</Label>
                    <TextInput type="text" name='name' value={formData.name} onChange={getValue} placeholder="Enter your name" required />
                </div>
                <div className='py-3'>
                    <Label htmlFor="email">Email</Label>
                    <TextInput type="email" name='email' value={formData.email} onChange={getValue} placeholder="Enter your email" required />
                </div>
                <div className='py-3'>
                    <Label htmlFor="phone">Phone</Label>
                    <TextInput type="text" name='phone' value={formData.phone} onChange={getValue} placeholder="Enter your mobile number" required />
                </div>
                <div className='py-3'>
                    <Label htmlFor="message">Message</Label>
                    <Textarea name='message' value={formData.message} onChange={getValue} placeholder="Leave a message..." required rows={4} />
                </div>
                <div className='py-3'>
                    <Button type="submit" className='w-[100%]'>
                        {formData._id ? 'Update' : 'save'}
                    </Button>
                </div>
            </form>
        </div>
    )
}

export default EnquiryForm
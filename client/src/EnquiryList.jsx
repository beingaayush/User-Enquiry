import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
function EnquiryList({ data, getAllEnquiry, setFormData }) {

    let deleteRow = (delid) => {
        axios.delete(`http://localhost:8000/api/website/enquiry/delete/${delid}`).then((res) => {
            toast.success("Enquiry Deleted Successfully")
            getAllEnquiry();
        })
    }

    let editRow = (editid) => {
        axios.get(`http://localhost:8000/api/website/enquiry/single/${editid}`).then((res) => {
            let data = res.data
            setFormData(data.enquiry)
        })
    }

    return (
        <div className='bg-gray-200 p-4'>
            <ToastContainer />
            <h2 className='text-[20px] font-bold text-center mb-4'>Enquiry List</h2>
            <div className="overflow-x-auto">
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableHeadCell>Sr NO</TableHeadCell>
                            <TableHeadCell>Name</TableHeadCell>
                            <TableHeadCell>Email</TableHeadCell>
                            <TableHeadCell>Phone</TableHeadCell>
                            <TableHeadCell>Message</TableHeadCell>
                            <TableHeadCell>
                                <span >Delete</span>
                            </TableHeadCell>
                            <TableHeadCell>
                                <span >Edit</span>
                            </TableHeadCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className="divide-y">

                        {
                            data.length >= 1 ?
                                data.map((item, index) => {
                                    return (
                                        <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item.name}</TableCell>
                                            <TableCell>{item.email}</TableCell>
                                            <TableCell>{item.phone}</TableCell>
                                            <TableCell>{item.message}</TableCell>

                                            <TableCell className='bg-red-500 text-white px-4 py-2 rounded-md text-center'>
                                                <button onClick={() => deleteRow(item._id)}>Delete</button>
                                            </TableCell>
                                            <TableCell className='bg-blue-500 text-white px-4 py-2 rounded-md text-center'>
                                                <button onClick={() => editRow(item._id)}>Edit</button>
                                            </TableCell>



                                        </TableRow>
                                    )
                                })
                                :
                                <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                    <TableCell colSpan={7} className='text-center'>No Data Found</TableCell>
                                </TableRow>
                        }

                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default EnquiryList
import React from 'react'
import ApplicentListing from '../components/ApplicentListing'
import Header from '../components/Header'

const ApplicentListingPage = () => {
  return (
    <div className="w-full flex items-center justify-center flex-col">
            <Header />

            <ApplicentListing />
        </div>
  )
}

export default ApplicentListingPage
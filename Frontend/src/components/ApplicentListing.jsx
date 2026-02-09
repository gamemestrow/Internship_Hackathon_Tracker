import React from 'react'
import ProfileListItems from './ProfileListItems'
import dummyUsers from '../assets/userProfile'

const ApplicentListing = () => {
  return (
    <div className="w-2/3">
        {
            dummyUsers.map((item, index) => (
                <ProfileListItems
                    key={index}
                    item={item}
                />
            ))
        }
        </div>
  )
}

export default ApplicentListing
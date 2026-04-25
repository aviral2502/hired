import { useUser } from '@clerk/clerk-react'
import React, { useEffect } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Trash2Icon } from 'lucide-react';
import { MapPinIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import useFetch from '@/hooks/use-fetch';
import { deleteJob, saveJob } from '@/api/apiJobs';
import { useState } from 'react';
import { BarLoader } from 'react-spinners';


const JobCard = ({
    job,
    isMyJob = false,
    savedInit = false,
    onJobSaved = () => {},
}) => {

    const [ saved, setSaved ] = useState (savedInit);

    const {
        fn: fnSavedJob,
        data: SavedJob,
        loading: loadingSavedJob,
    } = useFetch(saveJob, {
        alreadySaved: saved,
    } );
    
    const {user} = useUser();
    const { loading: loadingDeleteJob, fn: fnDeleteJob } = useFetch(deleteJob, {
    job_id: job.id,
  });

    const handleSavedJob = async () => {
        await fnSavedJob ( {
            user_id: user.id,
            job_id: job.id,
        });
        onJobSaved();
    };

    const handleDeleteJob = async () => {
    await fnDeleteJob();
    onJobAction();
  };

    useEffect(() => {
        if (SavedJob !== undefined)setSaved(SavedJob?.length > 0); 
    }, [SavedJob]);
  return (
    <Card className="flex flex-col">
        {loadingDeleteJob && (
        <BarLoader className="mt-4" width={"100%"} color="#36d7b7" />
      )}
        <CardHeader>
            <CardTitle className="flex justify-between font-bold ">
                {job.title}
                {isMyJob && (
                    <Trash2Icon 
                    fill='red'
                    size={18}
                    className='text-red-300 cursor-pointer'
                    onClick={handleDeleteJob}/>
                )}
                </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 flex-1">
            <div className='flex justify-between'>
                {job.company && <img 
            src={job.company.logo_url} className='h-6' />}
            <div className='flex gap-2 items-center '>
                <MapPinIcon size={15}  />
                {job.location}
            </div>
            </div>
            <hr />
            {job.description.substring(0, job.description.indexOf("."))}
        </CardContent>
        <CardFooter className="flex gap-2">
            <Link to={`/jobs/${job.id}`} className='flex-1'>
                <Button variant="secondary" className='w-full'>
                    More Details
                </Button>
            </Link>

            {!isMyJob && (
                <Button
                variant="outline"
                className="w-15"
                onClick={handleSavedJob}
                disabled = {loadingSavedJob}
                 >
                  { saved ? (
                   <Heart size={20} stroke="red" fill='red' />
                  ) : (
                    <Heart size={20}  />
                  )
                    }
                
                </Button>
            )}
        </CardFooter>
    </Card>
  )
}

export default JobCard

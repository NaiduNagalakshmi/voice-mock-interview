
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type{ Interview } from "@/types";
import { db } from "@/config/firebase.config";
import {doc, getDoc } from "firebase/firestore";
import { FormMockInterview } from "@/components/form-mock-interview";

export const CreateEditPage = () => {
    const {interviewId} = useParams<{ interviewId?: string }>();
    const [interview, setInterview] = useState<Interview | null>(null);

    useEffect(() => {
        const fetchInterview = async () => {
            if(interviewId){
            try{
                const interviewDoc = await getDoc(doc(db, "interviews", interviewId));
                if(interviewDoc.exists()){
                setInterview({...interviewDoc.data()}  as Interview);
            }

            }
            catch(error){
                console.log(error);

            }
        }
        };
    }, [interviewId])
    return <div className="my-4 flex-col w-full">
        <FormMockInterview initialData={interview} />

    </div>;
};

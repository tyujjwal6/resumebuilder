// src/pages/MyResumes.jsx
import React, { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useAuth } from '../contexts/authContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Eye, Download } from 'lucide-react';

const MyResumes = () => {
 const { user } = useAuth();
 const [resumes, setResumes] = useState([]);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
   const fetchResumes = async () => {
     try {
       const q = query(
         collection(db, 'resumes'),
         where('userId', '==', user.uid)
       );
       
       const querySnapshot = await getDocs(q);
       const resumeList = [];
       querySnapshot.forEach((doc) => {
         resumeList.push({ id: doc.id, ...doc.data() });
       });
       
       setResumes(resumeList);
     } catch (error) {
       console.error('Error fetching resumes:', error);
     } finally {
       setLoading(false);
     }
   };

   if (user) {
     fetchResumes();
   }
 }, [user]);

 if (loading) {
   return <div>Loading...</div>;
 }

 return (
   <div className="container mx-auto px-4 py-8">
     <h1 className="text-3xl font-bold mb-6">My Resumes</h1>
     
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
       {resumes.map((resume) => (
         <Card key={resume.id} className="shadow-lg">
           <CardContent className="p-6">
             <h2 className="text-xl font-semibold mb-2">{resume.candidateName}</h2>
             <p className="text-gray-600 mb-2">Template: {resume.template}</p>
             <p className="text-gray-600 mb-4">
               Created: {resume.createdAt?.toDate().toLocaleDateString()}
             </p>
             
             <div className="flex gap-4">
               <Button 
                 variant="outline"
                 onClick={() => window.open(resume.downloadURL, '_blank')}
               >
                 <Eye className="mr-2 h-4 w-4" /> View
               </Button>
               <Button
                 onClick={() => {
                   const link = document.createElement('a');
                   link.href = resume.downloadURL;
                   link.download = resume.fileName;
                   link.click();
                 }}
               >
                 <Download className="mr-2 h-4 w-4" /> Download
               </Button>
             </div>
           </CardContent>
         </Card>
       ))}
     </div>
     
     {resumes.length === 0 && (
       <p className="text-center text-gray-500 mt-8">
         No resumes found. Create your first resume now!
       </p>
     )}
   </div>
 );
};

export default MyResumes;
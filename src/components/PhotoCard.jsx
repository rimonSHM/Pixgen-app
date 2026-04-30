import { Button, Card, Chip, Separator } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { BiDownload } from 'react-icons/bi';
import { FaHeart } from 'react-icons/fa';


const PhotoCard = ({photo}) => {
   
   
    
    return (
        <Card className='border rounded-xl'>
            <div className='relative w-full aspect-square'>
                {/* <Image src={photo.imageUrl}  /> */}
                <Image src={photo?.imageUrl || ""} unoptimized alt={photo.title} fill className="rounded-lg object-cover" ></Image>

                <Chip className='absolute right-2 top-2'>{photo.category}</Chip>
                
            </div>

            <div>
                <h2 className='font-medium'>{photo.title}</h2>
            </div>

            <div className='flex gap-5'>
            <div className='flex items-center gap-2'>
                <p className=''><FaHeart /></p>
                <p>{photo.likes}</p>
            </div>
            <Separator orientation='vertical'></Separator>
            <div className='flex items-center gap-2'>
                <p className=''><BiDownload /></p>
                <p>{photo.downloads}</p>
            </div>
            </div>

            <Link href={`/all-photos/${photo.id}`}><Button variant='outline' className={'w-full'}>View</Button></Link>
        </Card>
    );
};

export default PhotoCard;



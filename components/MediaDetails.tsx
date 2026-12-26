'use client'

import { updateMediaDetails } from '@/lib/actions';
import { useState } from 'react';
import Link from 'next/link';
import StarDisplay from './StarDisplay';
import ChangeStatusButton from './ChangeStatusButton';
import DeleteModal from './DeleteModal';
import StarRating from './StarRating';
import Poster from './Poster';
import StatusChip from './StatusChip';
import { ArrowLeftIcon, DeleteIcon, EditIcon, FilmIcon, StarIcon, TvIcon } from './Icons';
import { getYear } from '@/lib/format';
import toast from 'react-hot-toast';

export default function MediaDetails(
    {id, title, posterPath, date, overview, voteAverage, userOpinion, userRating, status, mediaType}
    : {id: number, title: string, posterPath: string, date: string, overview: string, voteAverage: number, userOpinion: string, userRating: number, status: 'watched' | 'watchlist', mediaType: 'movie' | 'tv'}) {
      
      const [isModalOpen, setIsModalOpen] = useState(false);
      const [isEditing, setIsEditing] = useState(false);
      const [opinion, setOpinion] = useState(userOpinion ?? '');
      const [rating, setRating] = useState(userRating ?? 0);

      const mediaTypeDisplay = mediaType === 'movie' ? 'Movie' : 'Series';

      const handleEdit = async () => {
        try {
          await updateMediaDetails(id, rating, opinion);
          toast.success('Successfully updated!');
          setIsEditing(false);
        } catch (error) {
          toast.error('Something went wrong');
          console.error(error);
        }
      }
    
      return (
      <div className="flex flex-col gap-6">
        <Link href='/' className='btn -ml-4 w-fit text-muted hover:text-ink'>
          <ArrowLeftIcon className='size-4' />
          Back to archive
        </Link>

        <div className="grid items-start gap-8 md:grid-cols-[280px_1fr] md:gap-12">
          <Poster
            path={posterPath}
            title={title}
            sizes="(min-width: 768px) 280px, 220px"
            className="w-55 rounded-xl ring-1 ring-line md:w-full"
          />

          <div className="flex flex-col gap-5">
            <div className='flex flex-wrap gap-2'>
              <span className='chip'>
                {mediaType === 'movie' ? <FilmIcon className='size-3.5' /> : <TvIcon className='size-3.5' />}
                {mediaTypeDisplay}
              </span>
              <StatusChip status={status} />
            </div>

            <h1 className='text-4xl md:text-5xl'>{title}</h1>

            <div className='flex items-center gap-5 text-muted'>
              <span>{getYear(date)}</span>
              <span className='flex items-center gap-1.5'>
                <StarIcon filled className='size-4 text-accent-text' />
                {`${voteAverage.toFixed(1)} / 10`}
              </span>
            </div>

            {overview && <p className='max-w-[65ch] leading-relaxed'>{overview}</p>}

            <div className='flex flex-wrap gap-3'>
              {status === 'watchlist' && (
                <ChangeStatusButton id={id} />
              )}
              <button onClick={() => setIsEditing(true)} className="btn btn-secondary">
                <EditIcon className='size-4' />
                Edit
              </button>
              <button onClick={() => setIsModalOpen(true)} className="btn btn-danger">
                <DeleteIcon className='size-4' />
                Delete
              </button>
            </div>
            <DeleteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} id={id} title={title} />

            {isEditing ? (
              <div className='panel flex max-w-[65ch] flex-col gap-4 p-5'>
                <h2 className='text-2xl'>Your opinion</h2>
                <textarea 
                  value={opinion}
                  onChange={(e) => setOpinion(e.target.value)}
                  rows={4} 
                  aria-label="Your opinion"
                  placeholder="Your thoughts..." 
                  className="field"
                />
                <div>
                  <span className='label'>Your rating</span>
                  <StarRating rating={rating} onRate={setRating} />
                </div>
                <div className="flex justify-end gap-3">
                  <button onClick={() => setIsEditing(false)} className="btn btn-secondary">Cancel</button>
                  <button onClick={handleEdit} className="btn btn-primary">Save</button>
                </div>
              </div>
            ) : 
              (opinion || rating > 0) && (
                <div className='panel flex max-w-[65ch] flex-col gap-3 p-5'>
                  <h2 className='text-2xl'>Your opinion</h2>
                  {rating > 0 && <StarDisplay rating={rating} className='size-5' />}
                  {opinion && <p className='leading-relaxed whitespace-pre-line'>{opinion}</p>}
                </div>
              )}
          </div>
        </div>
      </div>
    );
}

import { supabase } from '$lib/utils/functions/supabase';
import type { ExerciseSubmissions } from '$lib/utils/types';
import { config } from '$lib/config';
import { profile } from '$lib/utils/store/user';
import { showCoinAnimation } from '$lib/utils/store/animation';
import { getProfile } from '$lib/utils/functions/appSetup'; // Import getProfile

export function fetchSubmissionStatus() {
  return supabase.from('submissionstatus').select(`*`);
}

export function fetchSubmissions(course_id: string) {
  return supabase
    .from('submission')
    .select(
      `
    id,
    created_at,
    answers:question_answer(*),
    exercise:exercise_id(
      id, title, due_by,
      lesson:lesson_id(id, title),
      questions:question(
        *,
        options:option(*),
        question_type:question_type_id(id, label)
      )
    ),
    status_id,
    feedback,
    course:course_id(*),
    groupmember:submitted_by(
      profile(*)
    )
  `
    )
    .match({
      course_id
    });
}

export async function fetchSubmission({
  courseId,
  exerciseId,
  submittedBy
}: {
  exerciseId: string;
  courseId?: string;
  submittedBy?: string;
}) {
  const query: {
    exercise_id: string;
    course_id?: string;
    submitted_by?: string;
  } = {
    exercise_id: exerciseId
  };

  if (courseId) {
    query.course_id = courseId;
  }
  if (submittedBy) {
    query.submitted_by = submittedBy;
  }

  return supabase
    .from('submission')
    .select(
      `
      id,
      answers:question_answer(*),
      status_id,
      feedback,
      submitted_by:groupmember!inner(
        profile!inner(
          id,
          fullname,
          avatar_url
        )
      )
    `
    )
    .match(query)
    .returns<ExerciseSubmissions[]>();
}

export async function updateSubmission(
  {
    id,
    status_id,
    total,
    feedback
  }: { id: string; status_id?: number; total?: number; feedback?: string },
  otherArgs?: Record<string, string>
) {
  const toUpdate: {
    status_id?: number;
    total?: number;
    feedback?: string;
  } = {
    status_id,
    feedback
  };

  if (typeof total === 'number') {
    toUpdate.total = total;
  }

  const { data, error: updateError } = await supabase.from('submission').update(toUpdate, otherArgs).match({ id });

  if (updateError) {
    console.error('Error updating submission:', updateError);
    throw new Error('Failed to update submission.');
  }

  // If the submission is graded (status_id: 3), award coins
  if (status_id === 3) { // Assuming 3 is the ID for 'Graded' status
    const userId = profile.id;
    const submissionData = data && data[0];
    const quizId = submissionData?.exercise_id; // Assuming exercise_id can serve as quizId
    const pointsEarned = total; // Use the total points from the submission

    if (userId && quizId && typeof pointsEarned === 'number') {
      try {
        const response = await fetch(`${config.backendUrl}/course/award-coins`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ quizId, userId, pointsEarned })
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error('Error awarding coins:', errorData);
        } else {
          const result = await response.json();
          console.log('Coins awarded successfully:', result);
          showCoinAnimation(result.awardedCoins);
          // Refresh user profile to update coin balance in the store
          getProfile();
        }
      } catch (error) {
        console.error('Network error while awarding coins:', error);
      }
    }
  }

  return { data, error: updateError };
}

export async function deleteSubmission(id: string) {
  return supabase.from('submission').delete().match({ id });
}

export async function updateQuestionAnswer(
  update: Record<string, string>,
  match: Record<string, string>
) {
  return supabase.from('question_answer').update(update).match(match);
}

import { Context, Hono } from 'hono';
import { ZCourseDownloadContent } from '$src/types/course';

import { generateCoursePdf } from '$src/utils/course';
import { katexRouter } from '$src/routes/course/katex';
import { lessonRouter } from '$src/routes/course/lesson';
import { presignRouter } from '$src/routes/course/presign';
import { z } from 'zod';
import { awardCoinsForQuiz } from '$src/services/awardCoins';

export const courseRouter = new Hono();

courseRouter.route('/katex', katexRouter);
courseRouter.route('/lesson', lessonRouter);
courseRouter.route('/presign', presignRouter);

courseRouter.post('/download/content', async (c: Context) => {
  try {
    const data = await c.req.json();
    const validatedData = ZCourseDownloadContent.parse(data);

    const pdfBuffer = await generateCoursePdf(validatedData);

    c.header('Content-Type', 'application/pdf');

    return c.body(
      new ReadableStream({
        start(controller) {
          controller.enqueue(pdfBuffer);
          controller.close();
        }
      })
    );
  } catch (error) {
    console.error('Error generating course PDF:', error);
    return c.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        details: error
      },
      400
    );
  }
});

const ZAwardCoinsRequest = z.object({
  quizId: z.string().uuid(),
  userId: z.string().uuid(),
  pointsEarned: z.number()
});

courseRouter.post('/award-coins', async (c: Context) => {
  try {
    const data = await c.req.json();
    const { quizId, userId, pointsEarned } = ZAwardCoinsRequest.parse(data);

    const awardedCoins = await awardCoinsForQuiz(quizId, userId, pointsEarned);

    return c.json({ success: true, awardedCoins });
  } catch (error) {
    console.error('Error awarding coins:', error);
    return c.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        details: error
      },
      400
    );
  }
});

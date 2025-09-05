import { createClient } from '@supabase/supabase-js';
import { config } from '$src/config';

const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

export async function awardCoinsForQuiz(quizId: string, userId: string, pointsEarned: number): Promise<number> {
  // In a real application, you would fetch quiz details to determine coin amount
  // For now, let's award a fixed amount of coins.
  const coinsToAward = pointsEarned;

  const { data, error } = await supabase
    .from('profile')
    .select('coins')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user coins:', error);
    throw new Error('Failed to fetch user coins.');
  }

  const currentCoins = data?.coins || 0;
  const newCoins = currentCoins + coinsToAward;

  const { error: updateError } = await supabase
    .from('profile')
    .update({ coins: newCoins })
    .eq('id', userId);

  if (updateError) {
    console.error('Error updating user coins:', updateError);
    throw new Error('Failed to update user coins.');
  }

  return coinsToAward;
}

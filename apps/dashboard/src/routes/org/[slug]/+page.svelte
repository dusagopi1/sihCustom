<script lang="ts">
  import { goto } from '$app/navigation';
  import CourseIcon from '$lib/components/Icons/CourseIcon.svelte';
  import Progress from '$lib/components/Progress/index.svelte';
  import UserProfile from 'carbon-icons-svelte/lib/UserProfile.svelte';

  import { snackbar } from '$lib/components/Snackbar/store';
  import { calDateDiff } from '$lib/utils/functions/date';
  import { getAccessToken } from '$lib/utils/functions/supabase';
  import { currentOrg, currentOrgPath } from '$lib/utils/store/org';
  import { profile } from '$lib/utils/store/user';
  import Book from 'carbon-icons-svelte/lib/Book.svelte';
  import UserMultiple from 'carbon-icons-svelte/lib/UserMultiple.svelte';

  import Avatar from '$lib/components/Avatar/index.svelte';
  import WelcomeModal from '$lib/components/WelcomeModal/WelcomeModal.svelte';
  import { getGreeting } from '$lib/utils/functions/date';
  import { t } from '$lib/utils/functions/translations';
  import { isOrgAdmin } from '$lib/utils/store/org';
  import { isMobile } from '$lib/utils/store/useMobile';
  import { Grid, Link, SkeletonPlaceholder } from 'carbon-components-svelte';

  // export let data;

  // async function fetchDashAnalytics(orgId: string) {
  //   if (!orgId) return;
  //
  //   const accessToken = await getAccessToken();
  //
  //   try {
  //     const response = await fetch('/api/analytics/dash', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //         Authorization: accessToken
  //       },
  //       body: JSON.stringify({ orgId })
  //     });
  //
  //     if (!response.ok) {
  //       console.error(response);
  //       throw new Error('Failed to fetch analytics data');
  //     }
  //
  //     dashAnalytics = (await response.json()) as OrganisationAnalytics;
  //   } catch (error) {
  //     snackbar.error('Failed to fetch analytics data');
  //   }
  // }
  //
  // $: fetchDashAnalytics($currentOrg.id);
  //
  // $: cards = [
  //   // {
  //   //   icon: CurrencyDollar,
  //   //   title: `${$t('dashboard.revenue')} ($)`,
  //   //   percentage: dashAnalytics?.revenue ?? 0,
  //   //   description: $t('dashboard.revenue_description'),
  //   //   hidePercentage: true
  //   // },
  //   {
  //     icon: Book,
  //     title: $t('dashboard.no_of_courses'),
  //     percentage: dashAnalytics?.numberOfCourses ?? 0,
  //     description: $t('dashboard.no_courses_description'),
  //     hidePercentage: true
  //   },
  //   {
  //     icon: UserMultiple,
  //     title: $t('dashboard.total_students'),
  //     percentage: dashAnalytics?.totalStudents ?? 0,
  //     description: $t('dashboard.total_students_description'),
  //     hidePercentage: true
  //   }
  // ];
</script>

<svelte:head>
  <title>Dashboard - ClassroomIO</title>
</svelte:head>

<WelcomeModal />

<div class="w-full max-w-5xl px-5 py-10 md:mx-auto">
  <div class="mb-5 flex items-center justify-between">
    <h1 class="mb-3 text-2xl font-bold dark:text-white md:text-3xl">
      {$t(getGreeting())}
      {$profile.fullname}!
    </h1>
    <div class="flex items-center">
      
    </div>
  </div>

  <div class="mb-10 flex flex-wrap items-start">
    <Grid class="px-0" fullWidth>
      <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {#each Array(3) as _}
          <SkeletonPlaceholder
            style="width: 100%; min-width: 300px; height: 10rem;"
            class="rounded-md"
          />
        {/each}
      </div>
    </Grid>
  </div>

  <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
    <div
      class="flex min-h-[45vh] w-full flex-col rounded-md border p-3 dark:border-neutral-600 md:p-5"
    >
      <h3 class="mt-0 text-2xl font-bold">
        {$t('dashboard.top_courses')}
      </h3>

      <div class="h-full space-y-6">
        {#each Array(5) as _}
          <SkeletonPlaceholder style="width: 100%; height: 40px;" class="rounded-md" />
        {/each}
      </div>
    </div>

    <div
      class="flex min-h-[45vh] w-full flex-col rounded-md border p-3 dark:border-neutral-600 md:p-5"
    >
      <h3 class="mt-0 text-2xl font-bold">
        {$t('dashboard.recent_enrollments')}
      </h3>

      <div class="h-full space-y-6">
        {#each Array(5) as _}
          <SkeletonPlaceholder style="width: 100%; height: 40px;" class="rounded-md" />
        {/each}
      </div>
    </div>
  </div>
</div>

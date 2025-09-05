<script lang="ts">
  import { page } from '$app/stores';
  // import CourseIcon from '$lib/Icons/CourseIcon.svelte';
  // import ChevronDown from 'carbon-icons-svelte/lib/ChevronDown.svelte';
  // import CloseLarge from 'carbon-icons-svelte/lib/CloseLarge.svelte';
  // import ForumIcon from 'carbon-icons-svelte/lib/Forum.svelte';
  // import MapCenter from 'carbon-icons-svelte/lib/MapCenter.svelte';
  // import TextAlignJustify from 'carbon-icons-svelte/lib/TextAlignJustify.svelte';
  // import { onMount } from 'svelte';
  // import { fly } from 'svelte/transition';

  // let stars = 0;
  // let showDrawer = false;
  // let showSolutions = false;
  let activeLink = '';
  // let closeTimeout: NodeJS.Timeout;

  // function closeSolutions() {
  //   closeTimeout = setTimeout(() => {
  //     showSolutions = false;
  //   }, 100);
  // }
  // function resetCloseTimeout() {
  //   clearTimeout(closeTimeout);
  // }
  //
  // function handleShowDrawer() {
  //   showDrawer = !showDrawer;
  // }
  //
  // function handleShowSolutions() {
  //   showSolutions = !showSolutions;
  // }
  //
  // const solutions = [
  //   {
  //     key: 'employee-training',
  //     title: 'Employee Training',
  //     subtitle: 'Keep your team in sync.'
  //   },
  //   {
  //     key: 'bootcamps',
  //     title: 'Bootcamps',
  //     subtitle: 'Drive student satisfaction.'
  //   },
  //   {
  //     key: 'customer-education',
  //     title: 'Customer Education',
  //     subtitle: 'Teach customers your product.'
  //   }
  // ];

  $: activeLink = $page.url.pathname;
  // $: activeHash = $page.url.hash;
  // $: isSolutionsActive = solutions.some((s) => activeHash.includes(s.key));
  //
  // async function setStars() {
  //   try {
  //     const response = await fetch('https://api.github.com/repos/classroomio/classroomio');
  //     const data = await response.json();
  //     stars = data?.stargazers_count || 0;
  //   } catch (error) {
  //     console.error('Error fetching GitHub stars:', error);
  //   }
  // }
  //
  // onMount(() => {
  //   setStars();
  // });
</script>

<div
  class="flex w-full justify-between items-center py-6 border-b-[1px] md:px-12 px-5 fixed top-0 z-[3000] filter backdrop-blur-xl shadow-sm bg-white"
>
  <a href="/" class="w-[10%]">
    <div class="flex items-center w-full">
      <img
        loading="lazy"
        width="28"
        height="28"
        src="/logo-512.png"
        alt="classroomio logo"
        class="w-6 md:w-10"
      />
      <h1 class="text-xs md:text-lg font-medium ml-2">ClassroomIO</h1>
    </div>
  </a>

  <nav class="w-[50%] hidden md:hidden lg:block">
    <ul class="flex justify-center items-center w-full gap-5">
      <a
        href="/signup"
        class="md:text-base w-fit rounded-md bg-blue-700 px-6 py-3 text-sm font-medium text-white text-center transition-all delay-100 hover:bg-blue-800 hover:shadow-xl hover:scale-95 lg:px-6 lg:py-4 lg:font-semibold"
        rel="noopener noreferrer nofollow"
      >
        Sign Up for Free
      </a>
    </ul>
  </nav>

  <div class="justify-between items-center flex-row hidden md:hidden lg:flex gap-3">
    <a
      class="md:text-base w-fit rounded-md bg-blue-700 px-6 py-3 text-sm font-medium text-white text-center transition-all delay-100 hover:bg-blue-800 hover:shadow-xl hover:scale-95 lg:px-6 lg:py-4 lg:font-semibold"
      href="/signup"
      rel="noopener noreferrer nofollow"
    >
      Sign Up for Free
    </a>
  </div>

  <button
    type="button"
    aria-label="Hamburger Menu"
    class="block md:block lg:hidden"
    on:click={() => (showSolutions = !showSolutions)}
  >
    <!-- <TextAlignJustify size={24} /> -->
  </button>

  <!-- {#if showSolutions}
    <div
      in:fly={{ x: 20, duration: 700 }}
      out:fly={{ x: 20, duration: 400 }}
      class="w-[60%] md:w-[40%] h-[100vh] border-2 sm:block lg:hidden px-3 pt-3 pb-2 md:p-7 absolute right-0 top-0 bg-white"
    >
      <div class="flex justify-between py-2 mb-5">
        <img
          loading="lazy"
          width="20"
          height="20"
          src="/logo-512.png"
          alt="classroomio logo"
          class="w-[15%]"
        />
        <button class="mr-5" on:click={handleShowSolutions}>
          <CloseLarge size={24} />
        </button>
      </div>
      <nav>
        <ul class="flex items-center flex-col lg:flex-row justify-between w-full">
          <li class="text-gray-800 font-semibold text-sm md:text-lg cursor-pointer w-full">
            <button
              class="w-full flex items-center justify-between hover:bg-gray-100 py-3 px-4 rounded-lg transition-all duration-200"
              on:click={handleShowDrawer}
              class:active={isSolutionsActive}
            >
              Our Superpowers <ChevronDown />
            </button>
            {#if showDrawer}
              <div in:fly={{ y: -20, duration: 700 }} out:fly={{ y: 20, duration: 400 }}>
                {#each solutions as solution}
                  <a
                    href="/{solution.key}"
                    on:click={() => {
                      handleShowSolutions();
                    }}
                  >
                    <p
                      class="font-normal text-xs text-gray-700 hover:bg-gray-100 rounded-lg py-2.5 pl-5 transition-colors duration-200"
                    >
                      {solution.title}
                    </p>
                  </a>
                {/each}
              </div>
            {/if}
          </li>
          <a
            class="text-gray-800 font-semibold text-sm md:text-lg cursor-pointer hover:bg-gray-100 py-3 px-4 rounded-xl w-full transition-all duration-200"
            on:click={handleShowSolutions}
            href="/tools"
          >
            <li>Free Tools</li>
          </a>
          <a
            class="text-gray-800 font-semibold text-sm md:text-lg cursor-pointer hover:bg-gray-100 py-3 px-4 rounded-md w-full transition-all duration-200"
            on:click={() => {
              handleShowSolutions();
            }}
            class:active={activeLink.startsWith('/blog')}
            href="/blog"
          >
            <li>Blog</li>
          </a>
          <a
            class="text-gray-800 font-semibold text-sm md:text-lg cursor-pointer hover:bg-gray-100 py-3 px-4 rounded-xl w-full transition-all duration-200"
            on:click={() => {
              handleShowSolutions();
            }}
            href="/pricing"
            class:active={activeLink.startsWith('/pricing')}
          >
            <li>Pricing</li>
          </a>
          <a
            class="text-gray-800 font-semibold text-sm md:text-lg cursor-pointer hover:bg-gray-100 py-3 px-4 rounded-md w-full transition-all duration-200"
            on:click={() => {
              handleShowSolutions();
            }}
            class:active={activeHash.includes('morefeatures')}
            href="/#morefeatures"
          >
            <li>More features</li>
          </a>
        </ul>
      </nav>
      <div class="flex items-start flex-col gap-y-2 mt-5 border-t-[1px] pt-5">
        <a
          href="/discord"
          target="_blank"
          class="flex items-center rounded-md w-full text-left py-4 px-4 hover:bg-gray-100 text-sm md:text-lg transition-all duration-200"
        >
          <img
            loading="lazy"
            alt="discord logo"
            src="/discord-blue.png"
            class="w-6 h-5 mr-2 cursor-pointer"
          />
          <span>Discord</span>
        </a>
        <a
          href="/github"
          target="_blank"
          class="flex items-center rounded-md w-full text-left py-4 px-4 hover:bg-gray-100 text-sm md:text-lg group transition-all duration-200"
        >
          <img
            loading="lazy"
            alt="github logo"
            src="/github-mark.png"
            class="w-5 h-5 cursor-pointer transition-transform duration-200 group-hover:scale-110"
          />
          <span class="ml-3 transition-colors duration-200 group-hover:text-black">Github</span>
          <span
            class="text-sm text-gray-600 font-medium ml-1 transition-colors duration-200 group-hover:text-black"
            >({stars})</span
          >
        </a>
        <a
          class="font-semibold after:content-['→'] rounded-md after:ml-2 w-full text-left py-4 px-4 hover:bg-gray-100 text-sm md:text-lg transition-all duration-200"
          href="https://app.classroomio.com"
        >
          Dashboard
        </a>
      </div>
    </div>
  {/if} -->
</div>

<style>
  .active {
    background-color: #f3f4f6;
    border-radius: 6px;
  }
</style>

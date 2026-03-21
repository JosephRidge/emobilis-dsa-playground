<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <!-- Two Column Layout -->
    <div class="flex flex-col lg:flex-row gap-8 mb-12 py-16">
      <!-- Left Side - Description -->
      <div class="lg:w-1/2 flex flex-col justify-center">
        <div class="flex items-center gap-3 mb-4">

          <span class="text-red-600  text-sm tracking-wider">TEACHABLE MACHINE</span>
        </div>

        <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
          Teachable <span class="text-red-600">Machine</span>
        </h2>

        <p class="text-xl text-gray-600 leading-relaxed mb-6">
          Train an AI with your camera/ files — no code required!
        </p>

        <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mb-6">
          <p class="text-gray-700">
            <strong class="text-red-600">Teach by example:</strong> Show the AI what you want it to recognize. The more examples you give, the smarter it gets. This is how real computer vision works!
          </p>
        </div>

      </div>

      <!-- Right Side - Interactive Area -->
      <div class="lg:w-1/2 rounded-2xl shadow-xl/20 border border-gray-200 bg-gray-50 p-6">
        <div class="text-center mb-4">
          <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-red-100 flex items-center justify-center">
            <span class="text-3xl"></span>
          </div>
          <h3 class="text-xl font-bold text-gray-800">Try Teachable Machine</h3>
          <p class="text-sm text-gray-500 mt-1">Train an AI to recognize your poses, sounds, or images</p>
        </div>

        <!-- Main CTA Button -->
        <a
          href="https://teachablemachine.withgoogle.com/train/image"
          target="_blank"
          class="block text-center px-6 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-bold hover:from-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg mb-6"
        >
          Launch Teachable Machine →
        </a>

        <div class="border-t border-gray-200 my-6"></div>



        <!-- Info Box -->
        <div class="mt-6 p-3 bg-amber-50 rounded-lg border border-amber-200">
          <div class="flex gap-2">
            <span class="text-amber-600"></span>
            <p class="text-xs text-amber-800">
              <strong class="font-medium">Pro Tip:</strong> Use your webcam! Teach the AI different poses or objects. The more examples you give, the better it gets.
            </p>
          </div>
        </div>
      </div>
    </div>


    <!-- Why This Matters Section -->
    <div class="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
      <div class="flex flex-col md:flex-row gap-6 items-center">
        <div class="flex-shrink-0">
          <div class="w-20 h-20 rounded-full bg-red-200 flex items-center justify-center">

          </div>
        </div>
        <div>
          <h3 class="text-xl font-bold text-gray-800 mb-2">Why This Matters</h3>
          <p class="text-gray-700 mb-2">
            Teachable Machine shows you that <strong class="text-red-600">AI is not magic</strong> it is pattern recognition.
            Just like you learned to recognize cats, dogs, or faces by seeing examples, AI learns the same way!
          </p>
          <p class="text-sm text-gray-600">
            This is the same technology used in self-driving cars, medical imaging, and your phone's face unlock.
            You're now training AI just like the pros do!
          </p>
        </div>

      </div>
    </div>

    <!-- Google Credit Section -->
    <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200 my-8">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" class="h-8">
           <div class="flex items-center gap-2">
            <span class="font-medium text-gray-700">Teachable Machine</span>
          </div>
        </div>
        <div class="text-center sm:text-right">
          <p class="text-xs text-gray-500">
            Teachable Machine is a project by
            <a href="https://google.com" target="_blank" rel="noopener noreferrer" class="text-red-600 hover:underline">Google</a>

          </p>
          <p class="text-xs text-gray-400 mt-1">
            Used with appreciation for educational purposes
          </p>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
const emit = defineEmits(['completed'])

function sendToNext() {
  emit('completed')
}
</script>
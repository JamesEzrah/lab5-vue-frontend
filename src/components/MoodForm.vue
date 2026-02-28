<template>
  <div class="container">
    <h1>Mood Check-in</h1>

    <div class="card">
      <input v-model="name" placeholder="Your Name..." />
      <input v-model="mood" placeholder="Type your mood..." />
      <button @click="submitMood">Submit</button>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
      <p v-if="successMessage" class="success">{{ successMessage }}</p>
      <p v-if="aiMessage" class="ai">{{ aiMessage }}</p>
    </div>

    <div class="card">
      <h3>Mood History</h3>
      <ul>
        <li v-for="m in moods" :key="m.id">
          <strong>{{ m.full_name }}</strong>: {{ m.mood_text }}
          <em>({{ formatDate(m.created_at) }})</em>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  name: "MoodForm",
  data() {
    return {
      name: "",
      mood: "",
      moods: [],
      errorMessage: "",
      successMessage: "",
      aiMessage: "", // temporary AI message
    };
  },
  methods: {
    clearMessages() {
      this.errorMessage = "";
      this.successMessage = "";
      this.aiMessage = "";
    },
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleString();
    },
    async submitMood() {
      this.clearMessages();

      if (!this.name.trim() || !this.mood.trim()) {
        this.errorMessage = "Please fill both fields";
        return;
      }

      try {
        const payload = {
          full_name: this.name.trim(),
          mood_text: this.mood.trim(),
        };
        await api.post("", payload);

        this.successMessage = "Mood submitted successfully!";
        this.name = "";
        this.mood = "";

        // Temporary AI response (pansamantala)
        const aiResponses = [
          "Keep smiling! 😊",
          "Stay positive today!",
          "Remember, every mood passes!",
          "Take a deep breath and relax."
        ];
        this.aiMessage = aiResponses[Math.floor(Math.random() * aiResponses.length)];

        await this.loadMoods(); // refresh history
      } catch (err) {
        console.error(err);
        this.errorMessage =
          err.response?.data?.message ||
          "Error submitting mood. Check backend or network.";
      }
    },
    async loadMoods() {
      this.clearMessages();
      try {
        const res = await api.get("");
        this.moods = Array.isArray(res.data) ? res.data : [];
      } catch (err) {
        console.error(err);
        this.errorMessage =
          err.response?.data?.message || "Error loading moods. Check backend or network.";
      }
    },
  },
  mounted() {
    this.loadMoods();
  },
};
</script>

<style scoped>
.container {
  max-width: 500px;
  margin: auto;
  font-family: sans-serif;
}
.card {
  background: #f9f9f9;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
}
button {
  margin-top: 0.5rem;
}
.error {
  color: red;
}
.success {
  color: green;
}
.ai {
  color: blue;
  font-style: italic;
  margin-top: 0.5rem;
}
</style>
<template>
  <div class="form-check form-switch">
    <input
        class="form-check-input"
        type="checkbox"
        id="flexSwitchCheckDefault"
        v-model="isChecked"
        @change="toggleSwitch"
    />
    <label class="form-check-label" for="flexSwitchCheckDefault">
      {{ isChecked ? '启用' : '禁用' }}
    </label>
  </div>
</template>

<script>
export default {
  name: 'ToggleSwitch',
  props: {
    modelValue: {
      type: Boolean
    }
  },
  data() {
    return {
      isChecked: this.modelValue
    };
  },
  watch: {
    modelValue(newValue) {
      this.isChecked = newValue;
    },
    isChecked(newValue) {
      this.$emit('update:modelValue', newValue);
    }
  },
  methods: {
    toggleSwitch() {
      this.$emit('change', this.isChecked);
    }
  }
};
</script>
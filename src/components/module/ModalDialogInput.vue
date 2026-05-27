<template>
  <div class="py-2">
    <div class="modal" :class="{ show: isChecked }" tabindex="-1" role="dialog" style="display: block;" v-if="isChecked">
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{title}}</h5>
          </div>
          <div class="modal-body">
            <input type="text" class="form-control" :value="input" @input="$emit('update:input', $event.target.value)" :placeholder=content>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-primary" @click="isChecked=false">取消</button>
            <button type="button" class="btn btn-primary" @click="isChecked=false; this.$emit('close')">确认</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ModalDialogInput',
  props: {
    modelValue: {
      type: Boolean
    },
    title: {
      type: String
    },
    content: {
      type: String
    },
    input: {
      type: String
    }
  },
  data() {
    return {
      isChecked: this.modelValue,
      dialogTitle: this.title,
      dialogContent: this.content,
    };
  },
  watch: {
    modelValue(newValue) {
      this.isChecked = newValue;
    },
    isChecked(newValue) {
      this.$emit('update:modelValue', newValue);
    },
    title(newValue) {
      this.dialogTitle = newValue;
    },
    content(newValue) {
      this.dialogContent = newValue;
    },
  }
}
</script>

<style scoped>
body {
  background-color: #f8f9fa;
}
.modal.show {
  display: block;
}
</style>
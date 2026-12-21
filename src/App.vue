<script setup></script>

<template>App组件
  <img src="@/assets/hero.png" />
  <el-button>Default</el-button>
  <el-button type="primary">Primary</el-button>
  <el-button type="success">Success</el-button>
  <el-button type="info">Info</el-button>
  <el-button type="warning">Warning</el-button>
  <el-button type="danger">Danger</el-button>
  <div class="container">App组件</div>
</template>
<style lang="scss" scoped>
  $font-size: 30px;
  .container {
    color: green;
    background-color: yellow;
    font-size: $font-size;
  }
</style>

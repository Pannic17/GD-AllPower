<script setup lang="ts">
import { computed } from "vue";
import { city, conditionNames, landmarkKinds } from "../data/city";
import { assetUrl } from "../data/archive";
const props = defineProps<{
  selected: string;
  era: string;
  illustrated: boolean;
  category: string;
  showPlaces: boolean;
}>();
const emit = defineEmits<{ select: [slug: string]; place: [id: string] }>();
const places = computed(() =>
  city.landmarks.filter((p) => !props.category || p.kind === props.category),
);
</script>
<template>
  <svg
    class="city-map-svg"
    viewBox="0 0 1040 760"
    role="group"
    aria-label="新迦太基模拟地图：选择地区与设施查看介绍"
    :class="{ illustrated }"
  >
    <title>新迦太基虚构城市模拟地图</title>
    <desc>
      北朝上，港口在东侧。位置、道路与边界均为新增规划草案。可用Tab选择地区并用回车打开介绍。
    </desc>
    <template v-if="illustrated">
      <image
        :href="assetUrl('maps/new-carthage-atlas.png')"
        width="1040"
        height="760"
        preserveAspectRatio="none"
      />
    </template>
    <template v-else>
      <rect width="1040" height="760" class="map-base-land" />
      <path
        d="M865 0 Q825 180 860 360 T875 760 H1040 V0Z"
        class="map-base-water"
      />
      <g class="map-road-network">
        <path
          d="M325 30 V720 M575 30 V720 M35 207 H850 M35 482 H865 M35 708 H875"
        />
        <path d="M40 42 H825 V705 M45 735 H905" class="map-railway" />
      </g>
      <text x="950" y="450" text-anchor="middle" class="map-water-label">
        外港水域
      </text>
      <text x="950" y="476" text-anchor="middle" class="map-water-label">
        规划示意
      </text>
    </template>
    <g
      v-for="district in city.districts"
      :key="district.id"
      class="map-district"
      :class="[
        district.eras[era].condition,
        { selected: selected === district.slug },
      ]"
      role="button"
      tabindex="0"
      :aria-label="`选择${district.name}地区`"
      :aria-pressed="selected === district.slug"
      @click="emit('select', district.slug)"
      @keydown.enter.prevent="emit('select', district.slug)"
      @keydown.space.prevent="emit('select', district.slug)"
    >
      <title>{{ district.name }}：{{ district.eras[era].title }}</title>
      <polygon :points="district.polygon" />
      <g
        class="map-district-label"
        :transform="`translate(${district.label[0]},${district.label[1]})`"
      >
        <rect x="-90" y="-28" width="180" height="53" rx="2" />
        <text text-anchor="middle" y="-7" class="map-district-name">
          {{ district.name }}
        </text>
        <text text-anchor="middle" y="13" class="map-district-status">
          {{ conditionNames[district.eras[era].condition] }} ·
          {{ district.eras[era].title }}
        </text>
      </g>
    </g>
    <g v-if="showPlaces" class="map-places">
      <g
        v-for="place in places"
        :key="place.id"
        class="map-place"
        :class="place.kind"
        role="button"
        tabindex="0"
        :aria-label="`查看设施：${place.name}`"
        @click="emit('place', place.id)"
        @keydown.enter.prevent="emit('place', place.id)"
        @keydown.space.prevent="emit('place', place.id)"
      >
        <title>{{ place.name }} · {{ landmarkKinds[place.kind] }}</title>
        <circle :cx="place.x" :cy="place.y" r="13" />
        <text :x="place.x" :y="place.y + 4" text-anchor="middle">
          {{ place.id.slice(1) }}
        </text>
      </g>
    </g>
    <g class="map-north" transform="translate(967,70)">
      <rect x="-26" y="-37" width="52" height="85" rx="2" />
      <text text-anchor="middle" y="-14">N</text>
      <path d="M0 -5 L-10 27 L0 20 L10 27Z" />
      <text text-anchor="middle" y="41">北</text>
    </g>
  </svg>
</template>

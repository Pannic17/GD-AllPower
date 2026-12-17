<script setup lang="ts">
import { RouterLink } from "vue-router";
import { party } from "../data/parties";
import { characterById } from "../data/archive";
import { characterPath } from "../data/people";
import CharacterPortrait from "./CharacterPortrait.vue";

const branches = [
  { title: "中央领导", ids: ["C01", "C02", "C03", "C10"] },
  { title: "行动与组织协调", ids: ["C05", "C04", "C06", "C07"] },
  { title: "新闻、教育与基层", ids: ["C08", "C09", "C11", "C12"] },
].map(({ title, ids }) => ({
  title,
  members: ids.map((id) => {
    const character = characterById(id)!;
    const office = party.offices.find((item) => item.characterId === id)!;
    return {
      ...office,
      name: character.name,
      role: character.role.replace(/^[A-Za-z ]+，/, ""),
    };
  }),
}));
</script>

<template>
  <section id="offices" class="party-section" aria-labelledby="offices-title">
    <header class="party-section-heading">
      <p class="place-kicker">THE ORGANIZATION</p>
      <h2 id="offices-title">人物与游戏职务</h2>
      <p>
        Blackwood 轰炸后，Robert、Franklin 和 Evelyn Brooks 共同领导。Simone
        接手了 Ed 的地下网络，党内职务仍是行动事务部长。
      </p>
    </header>
    <div class="party-offices">
      <div class="office-root">{{ party.identity.name }}</div>
      <ul class="office-branches">
        <li
          v-for="branch in branches"
          :key="branch.title"
          class="office-branch"
        >
          <h3>{{ branch.title }}</h3>
          <ul>
            <li
              v-for="member in branch.members"
              :key="member.characterId"
              class="office-member"
            >
              <RouterLink
                class="party-person"
                :to="characterPath(member.characterId)"
              >
                <CharacterPortrait :id="member.characterId" />
                <span>
                  <strong>{{ member.name }}</strong>
                  <small>{{ member.role }}</small>
                </span>
              </RouterLink>
              <p>
                <b>{{ member.responsibility }}</b
                >{{ member.boundary }}
              </p>
            </li>
          </ul>
        </li>
      </ul>
    </div>
    <p class="office-note">
      连线按职责归类，涵盖不同时期的成员。具体任期见
      <RouterLink
        :to="{ path: '/parties', query: $route.query, hash: '#leadership' }"
        >领导权更迭 ↓</RouterLink
      >
    </p>
  </section>
</template>

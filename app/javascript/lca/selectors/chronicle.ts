import { createCachedSelector } from 're-reselect'

import type { RootState } from '@lca/store.ts'
import { chronicleSortOrderSort } from '@lca/utils/index.ts'
import { canISeeBattlegroup } from './battlegroup.ts'
import { canISeeCharacter } from './character.ts'
import { entities, getCurrentPlayer } from './entities.ts'
import { canISeeQc } from './qc.ts'

const getState = (state: RootState) => state

export const getSpecificChronicle = (state: RootState, id: number) =>
  entities(state).chronicles[id]

const idMemoizer = (_state: RootState, id: number) => id

const getPlayers = (state: RootState) => entities(state).players

export const isChronicleLoaded = (state: RootState, id: number) =>
  getSpecificChronicle(state, id)?.st != null

export const getPlayersForChronicle = createCachedSelector(
  [getSpecificChronicle, isChronicleLoaded, getPlayers],
  (chronicle, loaded, players) =>
    loaded ? chronicle.players.map((c) => players[c]) : [],
)(idMemoizer)

export const getStorytellerForChronicle = createCachedSelector(
  [getSpecificChronicle, getPlayers],
  (chronicle, players) => players[chronicle?.st_id],
)(idMemoizer)

const getCharacters = (state: RootState) => entities(state).characters

export const getCharactersForChronicle = createCachedSelector(
  [getSpecificChronicle, getCharacters, getState],
  (chronicle, characters, state) =>
    (chronicle?.characters ?? [])
      .map((c) => characters[c])
      .filter((c) => canISeeCharacter(state, c?.id))
      .sort(chronicleSortOrderSort) || [],
)(idMemoizer)

const getQcs = (state: RootState) => entities(state).qcs

export const getQcsForChronicle = createCachedSelector(
  [getSpecificChronicle, getQcs, getState],
  (chronicle, qcs, state) =>
    (chronicle?.qcs ?? [])
      .map((c) => qcs[c])
      .filter((c) => canISeeQc(state, c?.id))
      .sort(chronicleSortOrderSort) || [],
)(idMemoizer)

const getBattlegroups = (state: RootState) => entities(state).battlegroups

export const getBattlegroupsForChronicle = createCachedSelector(
  [getSpecificChronicle, getBattlegroups, getState],
  (chronicle, battlegroups, state) =>
    (chronicle?.battlegroups ?? [])
      .map((c) => battlegroups[c])
      .filter((c) => canISeeBattlegroup(state, c?.id))
      .sort(chronicleSortOrderSort) || [],
)(idMemoizer)

export const amIStOfChronicle = createCachedSelector(
  [getCurrentPlayer, getSpecificChronicle],
  (player, chronicle) => player.id === chronicle?.st_id,
)((state, id) => (getSpecificChronicle(state, id) || { st_id: 0 }).st_id)

export const amIInChronicle = (state: RootState, id: number) => {
  const player = getCurrentPlayer(state)
  return [...player.chronicles, ...player.own_chronicles].includes(id)
}

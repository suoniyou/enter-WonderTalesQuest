import { useState } from 'react';
import { CharacterSelection } from './CharacterSelection';
import { ModeSelection } from './ModeSelection';
import { TopicSelection } from './TopicSelection';
import { WorldConceptsView } from './WorldConceptsView';
import { CompanionSelection } from './CompanionSelection';
import { StoryExperience } from './StoryExperience';

type Screen = 
  | 'character-select'
  | 'mode-select'
  | 'topic-select'
  | 'world-concepts'
  | 'companion-select'
  | 'story';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('character-select');
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState<'mystery-box' | 'exploration' | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [selectedCompanionIds, setSelectedCompanionIds] = useState<string[]>([]);

  const handleCharacterSelect = (characterId: string) => {
    setSelectedCharacterId(characterId);
    setCurrentScreen('mode-select');
  };

  const handleModeSelect = (mode: 'mystery-box' | 'exploration') => {
    setSelectedMode(mode);
    if (mode === 'mystery-box') {
      // 盲盒模式：随机选择话题
      const topics = ['interpersonal', 'financial', 'emotional', 'innovation', 'global', 'tech'];
      const randomTopic = topics[Math.floor(Math.random() * topics.length)];
      setSelectedTopicId(randomTopic);
      setCurrentScreen('world-concepts');
    } else {
      setCurrentScreen('topic-select');
    }
  };

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopicId(topicId);
    setCurrentScreen('world-concepts');
  };

  const handleConceptSelect = (conceptId: string) => {
    setSelectedConceptId(conceptId);
    setCurrentScreen('companion-select');
  };

  const handleStartAdventure = (companionIds: string[]) => {
    setSelectedCompanionIds(companionIds);
    setCurrentScreen('story');
  };

  const handleStoryComplete = () => {
    setSelectedConceptId(null);
    setSelectedCompanionIds([]);
    setCurrentScreen('topic-select');
  };

  return (
    <div className="w-full h-full">
      {currentScreen === 'character-select' && (
        <CharacterSelection onCharacterSelect={handleCharacterSelect} />
      )}

      {currentScreen === 'mode-select' && (
        <ModeSelection onModeSelect={handleModeSelect} />
      )}

      {currentScreen === 'topic-select' && (
        <TopicSelection
          onTopicSelect={handleTopicSelect}
          onBack={() => setCurrentScreen('mode-select')}
        />
      )}

      {currentScreen === 'world-concepts' && selectedTopicId && (
        <WorldConceptsView
          topicId={selectedTopicId}
          onConceptSelect={handleConceptSelect}
          onBack={() => setCurrentScreen('topic-select')}
        />
      )}

      {currentScreen === 'companion-select' && selectedConceptId && (
        <CompanionSelection
          worldConceptId={selectedConceptId}
          onStartAdventure={handleStartAdventure}
          onBack={() => setCurrentScreen('world-concepts')}
        />
      )}

      {currentScreen === 'story' && selectedCharacterId && selectedConceptId && (
        <StoryExperience
          characterId={selectedCharacterId}
          conceptId={selectedConceptId}
          companionIds={selectedCompanionIds}
          onComplete={handleStoryComplete}
        />
      )}
    </div>
  );
};

export default Index;

import { useState, useEffect } from 'react';
import { SplashScreen } from './SplashScreen';
import { CharacterCreation } from './CharacterCreation';
import { CharacterManagement } from './CharacterManagement';
import { ModeSelection } from './ModeSelection';
import { TopicSelection } from './TopicSelection';
import { WorldConceptsView } from './WorldConceptsView';
import { CompanionSelection } from './CompanionSelection';
import { StoryExperience } from './StoryExperience';
import { UserCharacter } from '@/types/adventure';
import { topics } from '@/data/topics';

type Screen =
  | 'splash'
  | 'character-creation'
  | 'character-management'
  | 'mode-selection'
  | 'topic-selection'
  | 'world-concepts'
  | 'companion-selection'
  | 'story';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [characters, setCharacters] = useState<UserCharacter[]>([]);
  const [currentCharacter, setCurrentCharacter] = useState<UserCharacter | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [selectedCompanionIds, setSelectedCompanionIds] = useState<string[]>([]);

  // Load characters from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('infinity-characters');
    if (saved) {
      setCharacters(JSON.parse(saved));
    }
  }, []);

  // Save characters to localStorage
  const saveCharacter = (character: UserCharacter) => {
    const updated = [...characters, character];
    setCharacters(updated);
    localStorage.setItem('infinity-characters', JSON.stringify(updated));
  };

  const handleSplashComplete = (isFirstTime: boolean) => {
    if (isFirstTime || characters.length === 0) {
      setCurrentScreen('character-creation');
    } else {
      setCurrentScreen('character-management');
    }
  };

  const handleCharacterCreated = (character: UserCharacter) => {
    saveCharacter(character);
    setCurrentCharacter(character);
    setCurrentScreen('mode-selection');
  };

  const handleCharacterSelected = (character: UserCharacter) => {
    setCurrentCharacter(character);
    setCurrentScreen('mode-selection');
  };

  const handleCreateNew = () => {
    setCurrentScreen('character-creation');
  };

  const handleEditCharacter = (character: UserCharacter) => {
    // TODO: Implement edit functionality
    console.log('Edit character:', character);
  };

  const handleModeSelect = (mode: 'mystery-box' | 'exploration') => {
    if (mode === 'mystery-box' && currentCharacter) {
      // Random topic based on user interests
      const userInterests = currentCharacter.interests;
      const relevantTopics = topics.filter((topic) =>
        userInterests.some((interest) =>
          topic.name.includes(interest) || topic.description.includes(interest)
        )
      );
      const randomTopic =
        relevantTopics.length > 0
          ? relevantTopics[Math.floor(Math.random() * relevantTopics.length)]
          : topics[Math.floor(Math.random() * topics.length)];

      setSelectedTopicId(randomTopic.id);
      setCurrentScreen('world-concepts');
    } else {
      setCurrentScreen('topic-selection');
    }
  };

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopicId(topicId);
    setCurrentScreen('world-concepts');
  };

  const handleConceptSelect = (conceptId: string) => {
    setSelectedConceptId(conceptId);
    setCurrentScreen('companion-selection');
  };

  const handleStartAdventure = (companionIds: string[]) => {
    setSelectedCompanionIds(companionIds);
    setCurrentScreen('story');
  };

  const handleStoryComplete = () => {
    setSelectedTopicId(null);
    setSelectedConceptId(null);
    setSelectedCompanionIds([]);
    setCurrentScreen('mode-selection');
  };

  return (
    <div className="w-full h-full">
      {currentScreen === 'splash' && <SplashScreen onComplete={handleSplashComplete} />}

      {currentScreen === 'character-creation' && (
        <CharacterCreation onComplete={handleCharacterCreated} />
      )}

      {currentScreen === 'character-management' && (
        <CharacterManagement
          characters={characters}
          onSelectCharacter={handleCharacterSelected}
          onCreateNew={handleCreateNew}
          onEditCharacter={handleEditCharacter}
        />
      )}

      {currentScreen === 'mode-selection' && (
        <ModeSelection onModeSelect={handleModeSelect} />
      )}

      {currentScreen === 'topic-selection' && (
        <TopicSelection onTopicSelect={handleTopicSelect} />
      )}

      {currentScreen === 'world-concepts' && selectedTopicId && (
        <WorldConceptsView
          topicId={selectedTopicId}
          onConceptSelect={handleConceptSelect}
          onBack={() => setCurrentScreen('topic-selection')}
        />
      )}

      {currentScreen === 'companion-selection' && selectedConceptId && (
        <CompanionSelection
          worldConceptId={selectedConceptId}
          onStartAdventure={handleStartAdventure}
          onBack={() => setCurrentScreen('world-concepts')}
        />
      )}

      {currentScreen === 'story' && currentCharacter && selectedTopicId && selectedConceptId && (
        <StoryExperience
          userName={currentCharacter.name}
          topicId={selectedTopicId}
          conceptId={selectedConceptId}
          companionIds={selectedCompanionIds}
          onComplete={handleStoryComplete}
        />
      )}
    </div>
  );
};

export default Index;

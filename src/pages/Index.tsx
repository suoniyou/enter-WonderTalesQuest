import { useState } from 'react';
import { CharacterSelection } from './CharacterSelection';
import { WorldMap } from './WorldMap';
import { StoryExperience } from './StoryExperience';

type Screen = 'character-select' | 'world-map' | 'story';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('character-select');
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);
  const [selectedWorldId, setSelectedWorldId] = useState<string | null>(null);

  const handleCharacterSelect = (characterId: string) => {
    setSelectedCharacterId(characterId);
    setCurrentScreen('world-map');
  };

  const handleWorldSelect = (worldId: string) => {
    setSelectedWorldId(worldId);
    setCurrentScreen('story');
  };

  const handleStoryComplete = () => {
    setSelectedWorldId(null);
    setCurrentScreen('world-map');
  };

  const handleBackToMap = () => {
    setSelectedWorldId(null);
    setCurrentScreen('world-map');
  };

  return (
    <div className="w-full h-full">
      {currentScreen === 'character-select' && (
        <CharacterSelection onCharacterSelect={handleCharacterSelect} />
      )}

      {currentScreen === 'world-map' && selectedCharacterId && (
        <WorldMap characterId={selectedCharacterId} onWorldSelect={handleWorldSelect} />
      )}

      {currentScreen === 'story' && selectedCharacterId && selectedWorldId && (
        <StoryExperience
          characterId={selectedCharacterId}
          worldId={selectedWorldId}
          onComplete={handleStoryComplete}
          onBack={handleBackToMap}
        />
      )}
    </div>
  );
};

export default Index;

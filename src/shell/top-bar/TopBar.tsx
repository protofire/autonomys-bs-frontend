// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex, Box, HStack } from '@chakra-ui/react';
import React from 'react';

import { CONTENT_MAX_WIDTH } from 'src/shell/layout/utils';

import CsvExportDownloads from 'src/features/csv-export/components/downloads/CsvExportDownloads';

import config from 'src/config';

import NetworkMenu from './chain-menu/ChainMenu';
import Settings from './settings/Settings';
import TopBarCustomRpc from './TopBarCustomRpc';
import TopBarStats from './TopBarStats';

const TopBar = () => {
  return (
    // not ideal if scrollbar is visible, but better than having a horizontal scroll
    <Box bgColor={{ _light: 'theme.topbar.bg._light', _dark: 'theme.topbar.bg._dark' }} position="sticky" left={ 0 } width="100%" maxWidth="100vw">
      <Flex
        py={ 2 }
        px={{ base: 3, lg: 6 }}
        m="0 auto"
        justifyContent="space-between"
        alignItems="center"
        maxW={ `${ CONTENT_MAX_WIDTH }px` }
      >
        <HStack gap={ 0 } fontSize="xs">
          { Boolean(config.shell.topBar.chainMenu.items || config.features.multichain.isEnabled) && <NetworkMenu/> }
          { !config.features.multichain.isEnabled ? <TopBarStats/> : <div/> }
        </HStack>
        <HStack
          alignItems="center"
          gap={ 3 }
        >
          <HStack gap={ 0 }>
            <TopBarCustomRpc/>
            <CsvExportDownloads/>
            <Settings/>
          </HStack>
        </HStack>
      </Flex>
    </Box>
  );
};

export default React.memo(TopBar);

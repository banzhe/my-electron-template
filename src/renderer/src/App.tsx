import { Button, Flex, Text } from '@radix-ui/themes'

function App(): React.JSX.Element {
  return (
    <Flex direction="column" gap="2">
      <div className="h-10 w-10 bg-black"></div>
      <Text>Hello from Radix Themes :)</Text>
      <Button>Lets go</Button>
    </Flex>
  )
}

export default App

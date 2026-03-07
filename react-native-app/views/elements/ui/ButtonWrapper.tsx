import {
    Pressable,
} from 'react-native';

type ButtonWrapperProps = {
    styleData?:object,
    pressedAction?:'translateY',
    children?:React.ReactNode
}

export const ButtonWrapper = ({
    styleData = {},
    pressedAction = 'translateY',
    children = (<></>)
}:ButtonWrapperProps) => {

    const handleTranslateY = (pressed:boolean) => {
        return {
            transform: [{ translateY: pressed ? 4 : 0 }]
        }
    }

    const handlePressedStyle = (pressed:boolean) => {
        if (pressedAction === 'translateY') {
            return handleTranslateY(pressed);
            
        }
    }

    return (
        <Pressable style={({pressed}) => {
            return [styleData, handlePressedStyle(pressed)];
        }}>
            {children}
        </Pressable>
    )
}


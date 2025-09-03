若依
unplugin-vue-router 自动路由


[Material Icons](https://fonts.google.com/icons)
```vue
 <v-icon icon="md:home"></v-icon>
 ```
 
[Material Design Icons](https://pictogrammers.com/library/mdi/)
```vue
 <v-icon color="green-darken-2" icon="mdi-account" size="large"></v-icon>
```

[Font Awesome 5](https://fontawesome.com/search?f=classic&s=regular&o=r)
```vue
 <i class="fa-regular fa-heart"></i>
  <v-icon icon="fa:fas fa-heart"></v-icon>
```


时间格式化：
```vue
import { useDate } from 'vuetify'
const date = useDate()
console.log(date.format(new Date(),"keyboardDateTime24h"))
```